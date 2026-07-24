"""
Generic repository base class.

Encapsulates common CRUD patterns so concrete repositories only need
to declare their model and add domain-specific queries. This is what
keeps services free of raw SQLAlchemy calls (Dependency Inversion).
"""
from typing import Generic, Type, TypeVar

from sqlalchemy import delete as sa_delete
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

ModelType = TypeVar("ModelType")


class BaseRepository(Generic[ModelType]):
    def __init__(self, model: Type[ModelType], session: AsyncSession):
        self.model = model
        self.session = session

    async def get_by_id(self, entity_id: str) -> ModelType | None:
        result = await self.session.execute(
            select(self.model).where(self.model.id == entity_id)  # type: ignore[attr-defined]
        )
        return result.scalar_one_or_none()

    async def list_all(self) -> list[ModelType]:
        result = await self.session.execute(select(self.model))
        return list(result.scalars().all())

    async def add(self, entity: ModelType) -> ModelType:
        self.session.add(entity)
        await self.session.commit()
        await self.session.refresh(entity)
        return entity

    async def delete(self, entity_id: str) -> None:
        await self.session.execute(
            sa_delete(self.model).where(self.model.id == entity_id)  # type: ignore[attr-defined]
        )
        await self.session.commit()
